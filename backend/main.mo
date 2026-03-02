import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

actor {
  type Inquiry = {
    name : Text;
    companyName : Text;
    email : Text;
    phone : Text;
    serviceType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let inquiries = List.empty<Inquiry>();

  public shared ({ caller }) func addInquiry(name : Text, companyName : Text, email : Text, phone : Text, serviceType : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      companyName;
      email;
      phone;
      serviceType;
      message;
      timestamp = Time.now();
    };
    inquiries.add(inquiry);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };
};
