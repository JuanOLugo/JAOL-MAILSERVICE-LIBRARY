class FunctUtils {

    public verifyIsEmail(email: string){
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email)
    }


}

export default new FunctUtils();