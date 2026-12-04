this.formOnLoad = function (executionContext) {
    var formContext = executionContext.getFormContext();
    formContext.ui.setFormNotification("Hello world v2", "INFO", "helloWorldMsg");
    if(formContext.getAttribute("fax").getValue()==null){
        formContext.getAttribute("fax").setValue("123-2345");
    }    
};