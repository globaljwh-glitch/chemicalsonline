import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import axiosInstance from "../axios";
import DOMPurify from "dompurify";
import ProductSpecs from './ProductSpecs';
import { useCart  } from "../utils/CartContext";
const api_url=import.meta.env.VITE_API_URL;

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();
   const handleChange = (e) => {
   let val = parseInt(e.target.value);
      if (isNaN(val) || val < 1) {
      setQuantity(1);
   } else {
      setQuantity(val);
   }
}

const handleBuyNow = () => {
    addToCart(product, quantity); // ensure it’s in cart
    navigate("/checkout"); // redirect
  };


  useEffect(() => {
    axiosInstance.get(`/api/products/${slug}`).then((res) => {
      console.log(res.data.product)
      setProduct(res.data.product);
      setLoading(false);
    });
  }, [slug]);
  

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

const cleanHtml = DOMPurify.sanitize(product.description || "");

const synonyms = product?.synonyms ? JSON.parse(product.synonyms) : [];
const applications = product?.applications ? JSON.parse(product.applications) : [];
const recommended_use = product?.recommended_use ? JSON.parse(product.recommended_use) : [];
const benefitsArray = product?.benefits ? product.benefits.split(",")  : [];
const characteristicsArray = product?.characteristics ? product.characteristics.split(",")  : [];
const prohibited_uses = product?.prohibited_uses ? JSON.parse(product.prohibited_uses) : [];

return (
<>
<div className="row">
   <div className="col-md-5">
      <div className="productLargeThumbCol m-auto">
         <div className="productLargeThumb">
            {/*<img src="/images/products/single-bottle_360x.jpg" alt="" className="imgResponsive" />*/}
             {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="img-fluid"
            />
          ) : (
            <img
              src="/no-image.jpg"
              alt="No Image"
              className="img-fluid"
            />
          )}
         </div>
      </div>
   </div>
   <div className="col-md-7">
      <div className="productDetailInfo mb-4">
         <div className="row">
            <div className="col-md-12">
               <h2>{product.name}</h2>
               {product.price && product.price !== "0" && product.price !== 0 && (
               <h1 className="">${parseFloat(product.price).toFixed(2)}</h1>
               )}
            </div>
            <div className="col-md-12">      
               {/* Parse option_1 */}
             {/* {product.option_1 && (
                <ProductSpecs option_1={product.option_1} />
              )}
              {product.option_2 && (
                <ProductSpecs option_1={product.option_2} />
              )}
              {product.option_3 && (
                <ProductSpecs option_1={product.option_3} />
              )} */}
            </div>
            <div className="col-md-12">
               <div className="productDetailInfo">
                  <table className="tableProductDdescription w-100 mb-3">
                     <tbody>
                      {product.product_no?.length > 0 && (
                        <tr>
                           <td>Product No.</td>
                           <td>{product.product_no}</td>
                        </tr>
                        )}
                      {product.supplier?.length > 0 && (
                        <tr>
                           <td>Supplier</td>
                           <td>{product.supplier}</td>
                        </tr>
                         )}
                      {product.cas_no?.length > 0 && (
                        <tr>
                           <td>CAS</td>
                           <td>{product.cas_no}</td>
                        </tr>
                         )}
                      {product.package_type?.length > 0 && (
                        <tr>
                           <td>Package Type</td>
                           <td><strong>{product.package_type}</strong></td>
                        </tr>
                        )}
                     </tbody>
                  </table>
               </div>
            </div>
            <div className="col-md-12">
               <div className="productQuantity mb-3">
                  <label>Quantity</label>
                  <div className="d-flex align-items-center">
                     <button
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                     >
                     <i className="fa-solid fa-minus"></i>
                     </button>
                     <input
                     type="text"
                     className="form-control text-center"
                     style={{ width: "60px" }}
                     value={quantity}
                     min="1"
                     onChange={handleChange} // 
                     />
                     <button
                        className="btn btn-outline-secondary"
                        onClick={() => setQuantity((q) => q + 1)}
                     >
                     <i className="fa-solid fa-plus"></i>
                     </button>
                  </div>
               </div>
            </div>
            <div className="col-md-12">
               <button className="btn btn-primary customBtn01 mt-2" id="AddToCart-product-template" onClick={() => addToCart(product,quantity)}>
               <i className="fa-solid fa-cart-shopping me-2"></i>
               Add to Cart
               </button>
               <button className="btn btn-primary ms-3 mt-2 customBtn01 customBtn01Fill" onClick={() => handleBuyNow(product)} id="buynow-product-template">
               Buy It Now
               </button>
            </div>

         </div>
      </div>
   </div>
   <div className="col-md-12">
     {/* <div className="productDescription">
         <p>{product.description}</p>
      </div>*/}
       <h2>Product Description</h2>
       <div className=""
           dangerouslySetInnerHTML={{ __html: cleanHtml }}
         />
      </div>
   </div>
    {Array.isArray(product.documents) && product.documents.length > 0 && (
   <div className="col-md-12">
      <h2>Documents</h2>
      <div className="supportingDocuments">
         <table className="tableProductDdescription w-100 mb-4">
            <tbody>
            
                {product.documents.filter(doc => doc.document_type === "1").map((doc, index) => (
               <tr key={index}>
                
                  <td>Technical Documents</td>
                  <td>{doc.name}</td>
                  <td style={{ width: "130px", whiteSpace: "nowrap" }}>
                     <a href={api_url+'/public/'+doc?.file} target="_blank">View</a>
                      
                  </td>
               </tr> ))}
                 {product.documents.filter(doc => doc.document_type === "2").map((doc, index) => (
               <tr key={index}>
                
                  <td>Product Documents</td>
                  <td>{doc.name}</td>
                  <td style={{ width: "130px", whiteSpace: "nowrap" }}>
                     <a href={api_url+'/public/'+doc?.file} target="_blank">View</a>
                      
                  </td>
               </tr> ))}
             
            </tbody>
         </table>
      </div>
   </div> )}
   <div className="col-md-12">
      <h2>Product Details</h2>
      <div class="productDetailInfo">
         <table class="tableProductDdescription w-100">
            <tbody>

               {synonyms.length > 0 && (
               <tr>
                  <td>Synonyms</td>
                  <td>
                     <ul className="mb-0 three-col-ul">
                      {synonyms.map((syn, index) => (
                        <li key={index}>{syn}</li>
                      ))}
                    </ul>
                 
                  </td>
               </tr> )}
                {applications.length > 0 && (
               <tr>
                  <td>Applications</td>
                  <td>
                     <ul className="mb-0 three-col-ul">
                      {applications.map((appli, index) => (
                        <li key={index}>{appli}</li>
                      ))}
                     </ul>
                  </td>
               </tr>  )}
                {characteristicsArray.length > 0 && (
               <tr>
                  <td>Characteristics</td>
                  <td><ul className="mb-0 three-col-ul">
                       {characteristicsArray.map((character, index) => (
                         <li key={index}>{character}</li>
                       ))}
                     </ul></td>
               </tr> )}
               {recommended_use.length > 0 && (
               <tr>
                  <td>Recommended Use</td>
                  <td>
                      <ul className="mb-0 three-col-ul">
                      {recommended_use.map((recomend, index) => (
                        <li key={index}>{recomend}</li>
                      ))}
                     </ul>
                     
                  </td>
               </tr> )}
               {benefitsArray.length > 0 && (
               <tr>
                  <td>Benefits</td>
                  <td><ul className="mb-0 three-col-ul">
                       {benefitsArray.map((benefit, index) => (
                         <li key={index}>{benefit}</li>
                       ))}
                     </ul></td>
               </tr>)}
               
               {product.grade?.length > 0 && (
               <tr>
                  <td>Grade</td>
                  <td>{product.grade}</td>
               </tr>
               )}
               {product.sku?.length > 0 && (
               <tr>
                  <td>SKU</td>
                  <td>{product.sku}</td>
               </tr>
                )}
               {product.form?.length > 0 && (
               <tr>
                  <td>Form</td>
                  <td>{product.form}</td>
               </tr>
               )}
               {prohibited_uses.length > 0 && (
               <tr>
                  <td>Prohibited Uses</td>
                  <td>
                     <ul className="mb-0 three-col-ul">
                      {prohibited_uses.map((prohibited, index) => (
                        <li key={index}>{prohibited}</li>
                      ))}
                    </ul>
                 
                  </td>
               </tr> )}
               {product.appearance?.length > 0 && (
               <tr>
                  <td>Appearance</td>
                  <td>{product.appearance}</td>
               </tr>
               )}
               {product.auto_ignition_temperature?.length > 0 && (
               <tr>
                  <td>Auto Ignition Temperature</td>
                  <td>{product.auto_ignition_temperature}</td>
               </tr>
                 )}
               {product.boiling_point?.length > 0 && (
               <tr>
                  <td>Boiling Point</td>
                  <td>{product.boiling_point}</td>
               </tr>
                 )}
               {product.california_prop?.length > 0 && (
               <tr>
                  <td>California Prop 65</td>
                  <td>{product.california_prop}</td>
               </tr>
                 )}
               {product.color?.length > 0 && (
               <tr>
                  <td>Color</td>
                  <td>{product.color}</td>
               </tr>
                 )}
               {product.density?.length > 0 && (
               <tr>
                  <td>Density</td>
                  <td>{product.density}</td>
               </tr>
                 )}
               {product.evaporation_rate?.length > 0 && (
               <tr>
                  <td>Evaporation Rate</td>
                  <td>{product.evaporation_rate}</td>
               </tr>
                 )}
               {product.flash_point?.length > 0 && (
               <tr>
                  <td>Flash Point</td>
                  <td>{product.flash_point}</td>
               </tr>
                 )}
               {product.kinematic_viscosity?.length > 0 && (
               <tr>
                  <td>Kinematic Viscosity</td>
                  <td>{product.kinematic_viscosity}</td>
               </tr>
                 )}
               {product.lower_explosion_limit?.length > 0 && (
               <tr>
                  <td>Lower Explosion Limit</td>
                  <td>{product.lower_explosion_limit}</td>
               </tr>
                 )}
               {product.melting_point?.length > 0 && (
               <tr>
                  <td>Melting Point</td>
                  <td>{product.melting_point}</td>
               </tr>
                 )}
               {product.odor?.length > 0 && (
               <tr>
                  <td>Odor</td>
                  <td>{product.odor}</td>
               </tr>
                 )}
               {product.odor_threshold?.length > 0 && (
               <tr>
                  <td>Odor Threshold</td>
                  <td>{product.odor_threshold}</td>
               </tr>
                 )}
               {product.partition_coefficient?.length > 0 && (
               <tr>
                  <td>Partition Coefficient</td>
                  <td>{product.partition_coefficient}</td>
               </tr>
                 )}
               {product.ph_value?.length > 0 && (
               <tr>
                  <td>pH</td>
                  <td>{product.ph_value}</td>
               </tr>
                 )}
               {product.relative_density?.length > 0 && (
               <tr>
                  <td>Relative Density</td>
                  <td>{product.relative_density}</td>
               </tr>
                 )}
               {product.relative_vapor_density?.length > 0 && (
               <tr>
                  <td>Relative Vapor Density</td>
                  <td>{product.relative_vapor_density}</td>
               </tr>
                 )}
               {product.solubility_water?.length > 0 && (
               <tr>
                  <td>Solubility in Water</td>
                  <td>{product.solubility_water}</td>
               </tr>
                 )}
               {product.thermal_decomposition?.length > 0 && (
               <tr>
                  <td>Thermal Decomposition</td>
                  <td>{product.thermal_decomposition}</td>
               </tr>
                 )}
               {product.upper_explosion_limit?.length > 0 && (
               <tr>
                  <td>Upper Explosion Limit</td>
                  <td>{product.upper_explosion_limit}</td>
               </tr>
                 )}
               {product.vapor_pressure?.length > 0 && (
               <tr>
                  <td>Vapor Pressure</td>
                  <td>{product.vapor_pressure}</td>
               </tr>
                )}
               {product.certifications?.length > 0 && (
               <tr>
                  <td>Certifications</td>
                  <td>{product.certifications}</td>
               </tr>
                )}
               {product.dynamic_viscosity?.length > 0 && (
               <tr>
                  <td>Dynamic Viscosity</td>
                  <td>{product.dynamic_viscosity}</td>
               </tr>
                 )}
               {product.freezing_point?.length > 0 && (
               <tr>
                  <td>Freezing Point</td>
                  <td>{product.freezing_point}</td>
               </tr>
                 )}
               {product.inci?.length > 0 && (
               <tr>
                  <td>INCI</td>
                  <td>{product.inci}</td>
               </tr>
                 )}
               {product.retired_product_no?.length > 0 && (
               <tr>
                  <td>Retired Product No.</td>
                  <td>{product.retired_product_no}</td>
               </tr>)}
               {product.gmo?.length > 0 && (
               <tr>
                  <td>GMO</td>
                  <td>{product.gmo}</td>
               </tr>)}
               {product.application_type?.length > 0 && (
               <tr>
                  <td>Application Type</td>
                  <td>{product.application_type}</td>
               </tr>)}
            </tbody>
         </table>
      </div>
   </div>
</>
);
}
