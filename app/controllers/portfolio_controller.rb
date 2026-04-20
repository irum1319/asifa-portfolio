class PortfolioController < ApplicationController
  def index
    @contact = Contact.new
  end

  def create_contact
    @contact = Contact.new(contact_params)
    if @contact.save
      redirect_to root_path, notice: "Message sent successfully!"
    else
      flash.now[:alert] = @contact.errors.full_messages.join(", ")
      render :index, status: :unprocessable_entity
    end
  end

  private

  def contact_params
    params.require(:contact).permit(:name, :email, :message)
  end
end
