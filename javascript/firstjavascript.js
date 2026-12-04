this.formOnLoad = function (executionContext) {
    var formContext = executionContext.getFormContext();

    formContext.ui.setFormNotification("Hello world v5", "INFO", "helloWorldMsg");
    if(formContext.getAttribute("fax").getValue()==null){
        formContext.getAttribute("fax").setValue("123-2345");
        formContext.getControl("fax").addNotification(
            {
                messages: ['fax number set to default'],
                notificationLevel: 'RECOMMENDATION',
                uniqueID: 'helloWorldMsg-2'
            }
        )
    }    
};
this.AddressStreet3Hide = function (executionContext) {
    var formContext = executionContext.getFormContext();
    formContext.getControl("address1_composite_compositionLinkControl_address1_line3").setVisible(false);
};