    import {useAuth} from "../store/auth";
    export const Service = () =>{
        const { services } = useAuth();
        console.log(services);
        const servicesArray = Array.isArray(services) ? services : Object.values(services);
        
        
        return (
            <section className="section-services">
                <div className="container grid grid-three-cols">
                {servicesArray.length > 0 ? (
                    servicesArray.map((curElem) => {
                        return (
                            <div className="card" key={curElem.id}>
                                <div className="card-img">
                                    <img src="/images/design.png" alt="our services" width="100" />
                                </div>

                                <div className="card-details">
                                    <div className="grid grid-two-cols">
                                        <p>{curElem.title}</p>
                                    </div>
                                    <p>{curElem.description}</p>
                                    <p>{curElem.createAt}</p>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <p>No services available at the moment.</p>
                )}
            </div>
        </section>
        );
    }; 
