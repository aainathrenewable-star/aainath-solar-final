/* Pure JavaScript calculations. Prices/yield are assumptions, not quotations. */
(function(root){
 function subsidy(kw, sector='residential'){
  if(!Number.isFinite(kw)||kw<=0) throw new Error('Enter a positive system size.');
  return sector==='residential' ? Math.min(kw,2)*30000+Math.min(Math.max(kw-2,0),1)*18000 : 0;
 }
 function estimate({units,tariff,roof,shade,sector,mode,kw,yieldYear=1500,costPerKw=55000,areaPerKw=100}){
  if(![units,tariff,roof,shade,yieldYear,costPerKw,areaPerKw].every(Number.isFinite)||units<=0||tariff<0||roof<=0||shade<=0||shade>1||yieldYear<=0||costPerKw<=0||areaPerKw<=0) throw new Error('Check your usage, tariff and roof area.');
  const needed=Math.ceil(units*12/(yieldYear*shade)*2)/2;
  const roofLimit=Math.floor(roof/areaPerKw*2)/2;
  const size=mode==='manual'?kw:Math.min(needed,roofLimit);
  if(!Number.isFinite(size)||size<0.5||size>500) throw new Error('Enter a system size from 0.5 to 500 kW and at least 50 sq ft of usable roof.');
  const generation=size*yieldYear*shade;
  const offset=Math.min(generation,units*12);
  const savings=offset*tariff;
  const gross=size*costPerKw, cfa=subsidy(size,sector),net=Math.max(0,gross-cfa);
  return {size,needed,roofLimit,generation,offset,savings,gross,cfa,net,payback:savings>0?net/savings:null,area:size*areaPerKw,roofWarning:size>roofLimit,limited:size<needed};
 }
 const api={subsidy,estimate};root.SolarMath=api;if(typeof module!=='undefined') module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
