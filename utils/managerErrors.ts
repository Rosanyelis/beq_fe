export const managerErrors = (error: any) => {
  console.log( {error} , "errorsssssss");

  return error?.response?.data?.errors ;
 
};
